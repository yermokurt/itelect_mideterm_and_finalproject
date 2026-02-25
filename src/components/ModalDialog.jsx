import React from 'react';
import Panel from './Panel';
import RpgButton from './RpgButton';

const ModalDialog = ({ isOpen, title, message, onClose, onConfirm, confirmText = "OK" }) => {
  if (!isOpen) return null;

  return (
    <div className="rpg-dialog">
      <Panel title={title} className="w-full max-w-sm mx-4 animate-[bounce_0.5s_ease-in-out]">
        <div className="py-4">
          <p className="text-xs leading-relaxed mb-6">{message}</p>
          <div className="flex justify-end gap-4">
            {onConfirm && (
              <RpgButton onClick={onConfirm} className="bg-emerald-600">
                {confirmText}
              </RpgButton>
            )}
            <RpgButton onClick={onClose} className={onConfirm ? "bg-red-800" : ""}>
              {onConfirm ? "CANCEL" : "CLOSE"}
            </RpgButton>
          </div>
        </div>
      </Panel>
    </div>
  );
};

export default ModalDialog;
