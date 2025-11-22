// src/components/Modals/AddModal.jsx
import React, { useState } from "react";
import InputField from "../Common/InputField";
import SubmitButton from "../Common/SubmitButton";
import { createUser } from "../Api/useApi";

export default function AddModal({ show, onClose, onSave }) {
  const [form, setForm] = useState({
    name: "",
    qty: "",
    expire: "",
    status: ""
  });
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  if (!show) return null; // 모달 안 보일 때 렌더링 안 함

  const handleChange = (field) => (e) => {
    setForm({ ...form, [field]: e.target.value });
  };

  const handleSubmit = async () => {
    try {
      setLoading(true);
      setError(null);
      await createUser(form);
      onSave();  // 목록 새로고침
      onClose(); // 모달 닫기
    } catch (err) {
      console.error(err);
      setError("저장 중 오류가 발생했습니다.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal show d-block" style={{ background: "#00000055" }}>
      <div className="modal-dialog">
        <div className="modal-content">

          <div className="modal-header">
            <h5 className="modal-title">Add Item</h5>
            <button type="button" className="btn-close" onClick={onClose} />
          </div>

          <div className="modal-body">
            <InputField label="이름" value={form.name} onChange={handleChange("name")} />
            <InputField label="수량" value={form.qty} type="number" onChange={handleChange("qty")} />
            <InputField label="유통기한" value={form.expire} onChange={handleChange("expire")} />
            <InputField label="상태" value={form.status} onChange={handleChange("status")} />

            {error && <p className="text-danger">{error}</p>}
          </div>

          <div className="modal-footer">
            <SubmitButton text="Save" onClick={handleSubmit} disabled={loading} />
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Cancel
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}
