import React, { useEffect, useState } from "react";
import { Form, Input, Button, Rate } from "antd";
import axios from "axios";
import { SmileOutlined } from "@ant-design/icons";
import { motion } from "framer-motion";

const FeedbackSection = () => {
  const [feedbacks, setFeedbacks] = useState([]);
  const [showForm, setShowForm] = useState(false);

  const fetchFeedbacks = async () => {
    try {
      const res = await axios.get(
        "http://localhost:8081/restapi/feedback/get-feedback"
      );
      setFeedbacks(res.data.data || []);
    } catch (err) {
      console.error("Error fetching feedbacks:", err);
    }
  };

  useEffect(() => {
    fetchFeedbacks();
  }, []);

  const onFinish = async (values) => {
    try {
      await axios.post(
        "http://localhost:8081/restapi/feedback/add-feedback",
        values
      );
      fetchFeedbacks();
      setShowForm(false);
    } catch (err) {
      console.error("Error submitting feedback:", err);
    }
  };

  return (
    <div className="py-16 bg-white">
      <div className="text-center mb-10">
        <h1 className="text-4xl font-bold text-[#18181B]">
          What Our Guests Say
        </h1>
        <p className="mt-3 text-lg text-[#18181B]/80 max-w-2xl mx-auto">
          Discover why discerning travelers choose QuickStay for their luxury
          accommodations around the world.
        </p>
      </div>

      <div className="overflow-hidden">
        <motion.div
          className="flex gap-8 px-6"
          animate={{ x: ["0%", "-50%"] }} // move left by half the width
          transition={{
          duration: feedbacks.length * 5,
          ease: "linear",
          repeat: Infinity,
          repeatType: "loop"
        }}
          style={{ display: "inline-flex" }} // make container inline-flex
        >
          {feedbacks.concat(feedbacks).map((item, index) => (
            <div
              key={index}
              className="bg-white text-[#18181B] w-[330px] min-h-[220px] p-6 rounded-xl shadow-lg border border-gray-200 inline-block break-words"
            >
              <h2 className="text-lg font-semibold">{item.name}</h2>
              <p className="text-sm text-[#18181B]/70 mb-2">
                {item.city}, {item.country}
              </p>

              <div className="flex items-center text-yellow-500 mb-3">
                {Array.from({ length: item.rating }).map((_, i) => (
                  <span key={i} className="text-xl">
                    ★
                  </span>
                ))}
                {Array.from({ length: 5 - item.rating }).map((_, i) => (
                  <span key={i} className="text-xl text-gray-300">
                    ★
                  </span>
                ))}
              </div>

              <p className="text-base font-medium text-[#18181B] leading-relaxed break-words">
                "{item.review}"
              </p>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Toggle Feedback Form */}
      <div className="text-center mt-10">
        <Button
          type="primary"
          style={{ backgroundColor: "#18181B", borderColor: "#18181B" }}
          onClick={() => setShowForm(!showForm)}
        >
          Add Feedback
        </Button>
      </div>

      {/* Feedback Form */}
      {showForm && (
        <div className="max-w-md mx-auto mt-8 p-6 bg-white rounded-lg shadow-md">
          <Form layout="vertical" onFinish={onFinish}>
            <Form.Item
              label="Name"
              name="name"
              rules={[{ required: true, message: "Please enter your name" }]}
            >
              <Input />
            </Form.Item>

            <Form.Item
              label="Country"
              name="country"
              rules={[{ required: true, message: "Please enter your country" }]}
            >
              <Input />
            </Form.Item>

            <Form.Item
              label="City"
              name="city"
              rules={[{ required: true, message: "Please enter your city" }]}
            >
              <Input />
            </Form.Item>

            <Form.Item
              label="Review"
              name="review"
              rules={[{ required: true, message: "Please enter your review" }]}
            >
              <Input.TextArea rows={4} />
            </Form.Item>

            <Form.Item
              label="Rating"
              name="rating"
              rules={[{ required: true, message: "Please select rating" }]}
            >
              <Rate />
            </Form.Item>

            <Form.Item>
              <Button
                type="primary"
                htmlType="submit"
                style={{ backgroundColor: "#18181B", borderColor: "#18181B" }}
                block
                icon={<SmileOutlined />}
              >
                Submit Feedback
              </Button>
            </Form.Item>
          </Form>
        </div>
      )}
    </div>
  );
};

export default FeedbackSection;
