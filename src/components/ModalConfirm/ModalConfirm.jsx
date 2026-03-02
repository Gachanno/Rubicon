import React from 'react';
import './ModalConfirm.scss';

const actionTexts = {
  remove: 'Вы уверены, что хотите отменить бронь этого товара?',
  clearAll: 'Вы уверены, что хотите отменить все брони?',
  confirmAll: 'Подтвердить все брони и создать заявку?',
  confirm: 'Подтвердить бронь этого товара и создать заявку?'
};

const ModalConfirm = ({ open, onConfirm, onCancel, action }) => {
  if (!open) return null;
  return (
    <div className="modal-confirm__overlay">
      <div className="modal-confirm__window">
        <div className="modal-confirm__text">{actionTexts[action] || 'Вы уверены?'}</div>
        <div className="modal-confirm__actions">
          <button className="modal-confirm__btn modal-confirm__btn--cancel" onClick={onCancel}>Нет</button>
          <button className="modal-confirm__btn modal-confirm__btn--confirm" onClick={onConfirm}>Да</button>
        </div>
      </div>
    </div>
  );
};

export default ModalConfirm;
