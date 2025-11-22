// src/components/Common/Loader.jsx
export default function Loader({ message = "불러오는 중입니다..." }) {
    return (
      <div className="text-center my-3">
        <div className="spinner-border text-primary" role="status" />
        <p className="mt-2">{message}</p>
      </div>
    );
  }
  