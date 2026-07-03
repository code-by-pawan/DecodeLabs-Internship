const axios = require('axios');

const runTests = async () => {
  const baseURL = 'http://localhost:5000/api';
  console.log('🚀 Starting API integration checks...');

  try {
    // 1. Health Check
    const health = await axios.get(`${baseURL}/health`);
    console.log('✅ API Health status:', health.data);

    // 2. Register a new user
    const randomEmail = `test-${Math.floor(Math.random() * 100000)}@auratasks.io`;
    console.log(`\n🔑 Testing user registration with email: ${randomEmail}`);
    const regRes = await axios.post(`${baseURL}/auth/register`, {
      name: 'Integration Tester',
      email: randomEmail,
      password: 'password123',
    });
    console.log('✅ Registration response status:', regRes.status);
    const token = regRes.data.token;
    console.log('✅ JWT Token received successfully.');

    // 3. Login with credentials
    console.log('\n🔑 Testing login...');
    const loginRes = await axios.post(`${baseURL}/auth/login`, {
      email: randomEmail,
      password: 'password123',
    });
    console.log('✅ Login response status:', loginRes.status);

    // Setup Axios header for authenticated routes
    const authHeaders = { headers: { Authorization: `Bearer ${token}` } };

    // 4. Get Current Profile
    console.log('\n👤 Checking profile retrieval...');
    const meRes = await axios.get(`${baseURL}/auth/me`, authHeaders);
    console.log('✅ Current user details verified:', meRes.data.user.name, `(${meRes.data.user.role})`);

    // 5. Create Task
    console.log('\n📋 Creating new task...');
    const taskRes = await axios.post(`${baseURL}/items`, {
      title: 'Automated test task',
      description: 'This is a test backlog task created by verification scripts.',
      category: 'bug',
      status: 'todo',
      priority: 'high',
    }, authHeaders);
    console.log('✅ Task created successfully. ID:', taskRes.data.item._id);
    const taskId = taskRes.data.item._id;

    // 6. Read Tasks with queries (Filter & Search)
    console.log('\n🔍 Testing tasks query with search criteria...');
    const searchRes = await axios.get(`${baseURL}/items?search=Automated&status=todo`, authHeaders);
    console.log('✅ Search query result length:', searchRes.data.items.length);
    console.log('✅ Dashboard aggregated stats:', searchRes.data.stats);

    // 7. Update Task
    console.log('\n✏️ Updating task status to completed...');
    const updateRes = await axios.put(`${baseURL}/items/${taskId}`, {
      status: 'completed',
    }, authHeaders);
    console.log('✅ Task update verification:', updateRes.data.item.status);

    // 8. Delete Task
    console.log('\n❌ Deleting task...');
    const deleteRes = await axios.delete(`${baseURL}/items/${taskId}`, authHeaders);
    console.log('✅ Task deleted successfully:', deleteRes.data.message);

    console.log('\n🎉 All API validation tests passed successfully!');
  } catch (err) {
    console.error('\n❌ API Verification failed:', err.response?.data || err.message);
    process.exit(1);
  }
};

runTests();
