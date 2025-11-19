import React from "react";
import { Modal, Form, Input, Button } from "antd";
import axios from "axios";
import { useSelector } from "react-redux";

const UpdatePasswordModal = ({ visible, onClose, openLoginModal }) => {
  const [form] = Form.useForm();
   const user = useSelector((state) => state.auth.user);


  const handleSave = async (values) => {
    if (values.newPassword !== values.confirmPassword) {
      alert("New Password and Confirm Password must match!");
      return;
    }

    try {
      const token = localStorage.getItem("token");

      const res = await axios.put(
        "http://localhost:8081/auth/update-password",
        {
          newPassword: values.newPassword,
          confirmPassword: values.confirmPassword,
          userId:user.id
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (res.data.logout) {
        localStorage.removeItem("token"); // Force logout
        onClose(); // Close Update Password Modal
        form.resetFields();
        openLoginModal(); // Show Login Modal (this should already exist in your app)
      }

      alert(res.data.message);
    } catch (err) {
      console.error(err);
      alert("Failed to update password");
    }
  };

  return (
    <Modal
      visible={visible}
      onCancel={onClose}
      footer={null}
      title={<span className="text-2xl font-bold">Update Password</span>}
      centered
      width={450}
    >
      <Form layout="vertical" form={form} onFinish={handleSave}>
        <Form.Item
          label="New Password"
          name="newPassword"
          rules={[{ required: true, message: "Please enter new password" }]}
        >
          <Input.Password className="h-12 px-3 text-lg" placeholder="Enter new password" />
        </Form.Item>

        <Form.Item
          label="Confirm Password"
          name="confirmPassword"
          rules={[{ required: true, message: "Please confirm password" }]}
        >
          <Input.Password className="h-12 px-3 text-lg" placeholder="Confirm password" />
        </Form.Item>

        <div className="flex justify-end mt-4">
          <Button type="primary" htmlType="submit" className="w-36 h-12 bg-[#18181B] text-lg font-bold">
            Update Password
          </Button>
        </div>
      </Form>
    </Modal>
  );
};

export default UpdatePasswordModal;
