import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes } from 'react-router';
import Login from './components/Login';
import { AuthProvider } from './components/auth';

test('redirects to the profile page after a successful login', async () => {
  const user = userEvent.setup();

  render(
    <AuthProvider>
      <MemoryRouter initialEntries={['/login']}>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/profile" element={<div>Profile page</div>} />
          <Route path="/" element={<div>Home page</div>} />
        </Routes>
      </MemoryRouter>
    </AuthProvider>
  );

  await user.type(screen.getByLabelText(/username/i), 'Alice');
  await user.click(screen.getByRole('button', { name: /login/i }));

  expect(screen.getByText(/profile page/i)).toBeInTheDocument();
});
