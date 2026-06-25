const BASE_URL = 'http://localhost:5000';
let token = null;
let taskId = null;

const testUser = {
  name: `SmokeTest User`,
  email: `smoketest_${Date.now()}@example.com`,
  password: 'Password123'
};

async function runTests() {
  console.log('\x1b[34m[TEST] Starting API Smoke Tests...\x1b[0m');

  try {
    // 1. Check Server Status
    console.log('[TEST] Checking API status endpoint...');
    const statusRes = await fetch(`${BASE_URL}/`);
    if (statusRes.status !== 200) throw new Error('Status endpoint failed');
    const statusData = await statusRes.json();
    console.log(`[TEST] Status: ${statusData.status}, Mode: ${statusData.database}`);

    // 2. Register
    console.log('[TEST] Registering new user...');
    const regRes = await fetch(`${BASE_URL}/api/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(testUser)
    });
    const regData = await regRes.json();
    if (regRes.status !== 201 || !regData.success) {
      throw new Error(`Register failed: ${JSON.stringify(regData)}`);
    }
    console.log('\x1b[32m[TEST] Register OK (201 Created)\x1b[0m');

    // 3. Login
    console.log('[TEST] Logging in user...');
    const logRes = await fetch(`${BASE_URL}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: testUser.email, password: testUser.password })
    });
    const logData = await logRes.json();
    if (logRes.status !== 200 || !logData.success) {
      throw new Error(`Login failed: ${JSON.stringify(logData)}`);
    }
    token = logData.token;
    console.log('\x1b[32m[TEST] Login OK (200 OK). JWT Token Acquired.\x1b[0m');

    // Headers with Auth
    const authHeaders = {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    };

    // 4. Create Task
    console.log('[TEST] Creating a new task...');
    const createTaskRes = await fetch(`${BASE_URL}/api/tasks`, {
      method: 'POST',
      headers: authHeaders,
      body: JSON.stringify({
        title: 'Smoke Test Action Item',
        description: 'Verify backend CRUD operations',
        priority: 'high',
        dueDate: new Date(Date.now() + 86400000).toISOString() // tomorrow
      })
    });
    const createTaskData = await createTaskRes.json();
    if (createTaskRes.status !== 201 || !createTaskData.success) {
      throw new Error(`Create Task failed: ${JSON.stringify(createTaskData)}`);
    }
    taskId = createTaskData.task._id;
    console.log(`\x1b[32m[TEST] Create Task OK (201 Created). Task ID: ${taskId}\x1b[0m`);

    // 5. Get Task List
    console.log('[TEST] Listing user tasks...');
    const listRes = await fetch(`${BASE_URL}/api/tasks`, { headers: authHeaders });
    const listData = await listRes.json();
    if (listRes.status !== 200 || !listData.success || listData.tasks.length === 0) {
      throw new Error(`List tasks failed: ${JSON.stringify(listData)}`);
    }
    console.log(`\x1b[32m[TEST] Get Tasks OK (200 OK). Found ${listData.pagination.totalTasks} tasks.\x1b[0m`);

    // 6. Update Task
    console.log('[TEST] Completing the created task...');
    const updateRes = await fetch(`${BASE_URL}/api/tasks/${taskId}`, {
      method: 'PUT',
      headers: authHeaders,
      body: JSON.stringify({ status: 'completed' })
    });
    const updateData = await updateRes.json();
    if (updateRes.status !== 200 || !updateData.success || updateData.task.status !== 'completed') {
      throw new Error(`Update task failed: ${JSON.stringify(updateData)}`);
    }
    console.log('\x1b[32m[TEST] Update Task OK (200 OK). Status toggled to completed.\x1b[0m');

    // 7. Get Stats
    console.log('[TEST] Fetching analytics statistics...');
    const statsRes = await fetch(`${BASE_URL}/api/tasks/stats`, { headers: authHeaders });
    const statsData = await statsRes.json();
    if (statsRes.status !== 200 || !statsData.success || statsData.stats.completedTasks < 1) {
      throw new Error(`Get stats failed: ${JSON.stringify(statsData)}`);
    }
    console.log(`\x1b[32m[TEST] Task Stats OK (200 OK). Completion rate: ${statsData.stats.completionRate}%\x1b[0m`);

    // 8. Fetch Profile
    console.log('[TEST] Retrieving profile details...');
    const profRes = await fetch(`${BASE_URL}/api/users/profile`, { headers: authHeaders });
    const profData = await profRes.json();
    if (profRes.status !== 200 || !profData.success) {
      throw new Error(`Get Profile failed: ${JSON.stringify(profData)}`);
    }
    console.log(`\x1b[32m[TEST] User Profile OK (200 OK). User: ${profData.user.name}\x1b[0m`);

    // 9. Fetch Activity Logs
    console.log('[TEST] Loading security activity logs...');
    const logsRes = await fetch(`${BASE_URL}/api/users/activity`, { headers: authHeaders });
    const logsData = await logsRes.json();
    if (logsRes.status !== 200 || !logsData.success || logsData.logs.length === 0) {
      throw new Error(`Get Activity Logs failed: ${JSON.stringify(logsData)}`);
    }
    console.log(`\x1b[32m[TEST] Audit Activity Logs OK (200 OK). Logs found: ${logsData.count}\x1b[0m`);

    console.log('\n\x1b[32;1m===============================================');
    console.log('🎉 ALL BACKEND ENDPOINT VERIFICATIONS PASSED 🎉');
    console.log('===============================================\x1b[0m');
    process.exit(0);

  } catch (error) {
    console.error('\n\x1b[31;1m===============================================');
    console.error(`❌ SMOKE TEST FAILURE: ${error.message}`);
    console.error('===============================================\x1b[0m');
    process.exit(1);
  }
}

runTests();
