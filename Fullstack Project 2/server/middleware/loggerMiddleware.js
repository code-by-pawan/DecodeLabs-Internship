export const requestLogger = (req, res, next) => {
  const startTime = Date.now();

  res.on('finish', () => {
    const duration = Date.now() - startTime;
    const { method, originalUrl, ip } = req;
    const statusCode = res.statusCode;

    // Color codes
    let statusColor = '\x1b[32m'; // Green for 2xx
    if (statusCode >= 300 && statusCode < 400) {
      statusColor = '\x1b[36m'; // Cyan for 3xx
    } else if (statusCode >= 400 && statusCode < 500) {
      statusColor = '\x1b[33m'; // Yellow for 4xx
    } else if (statusCode >= 500) {
      statusColor = '\x1b[31m'; // Red for 5xx
    }

    const resetColor = '\x1b[0m';
    const timestamp = new Date().toISOString();

    console.log(
      `[${timestamp}] ${method} ${originalUrl} - ${statusColor}${statusCode}${resetColor} - ${duration}ms - IP: ${ip}`
    );
  });

  next();
};
