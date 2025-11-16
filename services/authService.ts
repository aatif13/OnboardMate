export const login = (email: string, password: string): Promise<{ success: boolean; message?: string }> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      // In a real app, you would make an API call to your authentication backend.
      // This is a mock implementation for demonstration purposes.
      if (!email || !password) {
        resolve({ success: false, message: 'Please enter your credentials.' });
      } else if (email.toLowerCase() === 'newhire@company.com' && password === 'password') {
        resolve({ success: true });
      } else {
        resolve({ success: false, message: 'Invalid credentials. Please check your Employee ID and Password.' });
      }
    }, 1000); // Simulate network delay
  });
};
