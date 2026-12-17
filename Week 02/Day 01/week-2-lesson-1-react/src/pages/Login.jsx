import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Alert, Button, Form, Input } from "antd";
import { useUser } from "../context/UserContext";
import api from "../utilities/apiClient";
import { saveSession } from "../utilities/session";

const Login = () => {
  const navigate = useNavigate();
  const { setUser } = useUser();
  const [error, setError] = useState("");

  const handleLogin = async (values) => {
    try {
      const response = await api.post("/login", values);
      saveSession(response.data);
      setUser(response.data.user);
      navigate("/cars");
    } catch (err) {
      setError(err.response?.data?.error || "Could not login");
    }
  };

  return (
    <div>
      <h2 style={{ color: "black" }}>Login</h2>

      <Form
        layout="vertical"
        onFinish={handleLogin}
        style={{
          padding: "5px",
          maxWidth: "250px",
          margin: "0 auto",
          boxShadow: "0px 2px 7px 2px #2f2f2f61",
        }}
      >
        {error && <Alert type="error" message={error} />}

        <Form.Item
          name="email"
          label="Email"
          rules={[{ required: true, message: "Email is required" }]}
        >
          <Input />
        </Form.Item>

        <Form.Item
          name="password"
          label="Password"
          rules={[{ required: true, message: "Password is required" }]}
        >
          <Input.Password />
        </Form.Item>

        <Button
          style={{ width: "50%", marginBottom: "5px" }}
          type="primary"
          htmlType="submit"
          block
        >
          Login
        </Button>
      </Form>
    </div>
  );
};

export default Login;
