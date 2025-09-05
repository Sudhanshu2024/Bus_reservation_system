import axios from 'axios';

// Service-specific base URLs
const SERVICE_URLS = {
  auth: 'http://localhost:8081',
  bus: 'http://localhost:8082', 
  trip: 'http://localhost:8083',
  booking: 'http://localhost:8084',
  payment: 'http://localhost:8085',
  notification: 'http://localhost:8086',
  report: 'http://localhost:8087'
};

// Create clients for each service
const createServiceClient = (baseURL) => {
  const client = axios.create({ baseURL });
  
  // Attach token from localStorage if available
  client.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers = config.headers || {};
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  });
  
  return client;
};

// Export service-specific clients
export const authClient = createServiceClient(SERVICE_URLS.auth);
export const busClient = createServiceClient(SERVICE_URLS.bus);
export const tripClient = createServiceClient(SERVICE_URLS.trip);
export const bookingClient = createServiceClient(SERVICE_URLS.booking);
export const paymentClient = createServiceClient(SERVICE_URLS.payment);
export const notificationClient = createServiceClient(SERVICE_URLS.notification);
export const reportClient = createServiceClient(SERVICE_URLS.report);

// Default client for backward compatibility (auth service)
export default authClient;


