import React, { useEffect } from "react";
import { Modal, Form, Input, Button, DatePicker, Select } from "antd";
import axios from "axios";
import { useSelector, useDispatch } from "react-redux";
import dayjs from "dayjs";
import { setUser } from "../redux/actions/authActions";

const { Option } = Select;

const ProfileModal = ({ visible, onClose }) => {
  const [form] = Form.useForm();
  const dispatch = useDispatch();

    const user = useSelector((state) => state.auth.user);
 
  console.log(user,"profileuser")
  const loggedUser = JSON.parse(localStorage.getItem("user"));

  console.log(loggedUser,"ser redux")


  useEffect(() => {
    if (!visible || !user) return;

    form.setFieldsValue({
      firstName: user.firstName || "",
      lastName: user.lastName || "",
      dob: user.dob ? dayjs(user.dob) : null,
      gender: user.gender || "",
      address: user.address || "",
      state: user.state || "",
      city: user.city || "",
      pincode: user.pincode || "",
      email: user.email || "",
      mobile: user.mobile || "",
    });
  }, [visible, form, user]);

  const handleSave = async (values) => {
    try {
      const payload = {
        userId: user.id, 
        ...values,
      };

      if (values.dob) payload.dob = values.dob.toISOString();

      const res = await axios.put("http://localhost:8081/auth/profile", payload);

      dispatch(setUser(res.data.updatedUser));

      alert("✅ Profile updated successfully!");
      onClose();
    } catch (err) {
      console.error(err);
      alert("❌ Failed to update profile");
    }
  };

  return (
    <Modal
      open={visible}
      onCancel={onClose}
      footer={null}
      centered
      width={900}
      title={<span className="text-3xl font-bold w-full text-center block">My Profile</span>}
    >
      <Form form={form} layout="vertical" onFinish={handleSave}>

        {/* ROW 1 */}
        <div className="flex flex-wrap gap-4 mb-6 mt-6">
          <Form.Item name="firstName" label="First Name" className="flex-1 min-w-[180px]">
            <Input className="h-12 text-lg" placeholder="First Name" value={form.firstName} defaultValue={form.firstName} />
          </Form.Item>

          <Form.Item name="lastName" label="Last Name" className="flex-1 min-w-[180px]">
            <Input className="h-12 text-lg" placeholder="Last Name" />
          </Form.Item>

          <Form.Item name="dob" label="Date of Birth" className="flex-1 min-w-[180px]">
            <DatePicker className="h-12 w-full text-lg" />
          </Form.Item>

          <Form.Item name="gender" label="Gender" className="flex-1 min-w-[180px]">
            <Select className="h-12 text-lg" placeholder="Select gender">
              <Option value="male">Male</Option>
              <Option value="female">Female</Option>
              <Option value="other">Other</Option>
            </Select>
          </Form.Item>
        </div>

        {/* ROW 2 */}
        <div className="flex flex-wrap gap-4 mb-6">
          <Form.Item name="address" label="Address" className="flex-1 min-w-[180px]">
            <Input className="h-12 text-lg" placeholder="Address" />
          </Form.Item>

          <Form.Item name="state" label="State" className="flex-1 min-w-[180px]">
            <Input className="h-12 text-lg" placeholder="State" />
          </Form.Item>

          <Form.Item name="city" label="City" className="flex-1 min-w-[180px]">
            <Input className="h-12 text-lg" placeholder="City" />
          </Form.Item>

          <Form.Item name="pincode" label="Pincode" className="flex-1 min-w-[180px]">
            <Input className="h-12 text-lg" placeholder="Pincode" />
          </Form.Item>
        </div>

        {/* ROW 3 */}
        <div className="flex flex-wrap gap-4 mb-6">
          <Form.Item name="email" label="Email" className="flex-1 min-w-[180px]">
            <Input className="h-12 text-lg" placeholder="Email"  />
          </Form.Item>

          <Form.Item name="mobile" label="Mobile No" className="flex-1 min-w-[180px]">
            <Input className="h-12 text-lg" placeholder="Mobile Number" />
          </Form.Item>
        </div>

        <div className="flex justify-end">
          <Button
            type="primary"
            htmlType="submit"
            className="h-12 px-8 text-lg font-semibold"
            style={{ background: "#18181B" }}
          >
            Update
          </Button>
        </div>
      </Form>
    </Modal>
  );
};

export default ProfileModal;
