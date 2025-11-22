// src/components/Items/ItemRow.jsx
import React from "react";

export default function ItemRow({ item, onEdit, onDelete, formatPrice, getStatusBadge }) {
  return (
    <tr>
      <td>{item.id}</td>
      <td>
        <strong>{item.name}</strong>
      </td>
      <td>{item.type}</td>
      <td>{item.qty}</td>
      <td>
        <span className={`badge ${getStatusBadge(item.status)}`}>
          {item.status}
        </span>
      </td>
      <td>{item.buy}</td>
      <td>{item.expire}</td>
      <td>{formatPrice(item.price)}원</td>
      <td>{item.note || ""}</td>
      <td className="text-nowrap">
        <button
          className="btn btn-sm btn-outline-primary me-1"
          onClick={onEdit}
        >
          <i className="ri-edit-2-line"></i>
        </button>
        <button
          className="btn btn-sm btn-outline-danger"
          onClick={onDelete}
        >
          <i className="ri-delete-bin-6-line"></i>
        </button>
      </td>
    </tr>
  );
}
