const API_BASE_URL = 'http://127.0.0.1:8000'; // Adjust if needed

export interface ParentLoginResponse {
  message: string;
  user_type: string;
  user_id: number;
}

export interface ChildLoginResponse {
  message: string;
  user_type: string;
  user_id: number;
}

export async function loginParent(email: string, password: string): Promise<ParentLoginResponse | null> {
  try {
    const response = await fetch(`${API_BASE_URL}/login/`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        username: email,
        password: password,
        user_type: 'parent',
      }),
    });

    if (response.ok) {
      const data: ParentLoginResponse = await response.json();
      return data;
    } else {
      const errorData = await response.json();
      console.error('Login failed:', errorData);
      return null;
    }
  } catch (error) {
    console.error('Network error:', error);
    return null;
  }
}

export async function loginChild(username: string, password: string): Promise<ChildLoginResponse | null> {
  try {
    const response = await fetch(`${API_BASE_URL}/login/`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        username: username,
        password: password,
        user_type: 'child',
      }),
    });

    if (response.ok) {
      const data: ChildLoginResponse = await response.json();
      return data;
    } else {
      const errorData = await response.json();
      console.error('Login failed:', errorData);
      return null;
    }
  } catch (error) {
    console.error('Network error:', error);
    return null;
  }
}
