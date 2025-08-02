import { Modal, ModalBody, ModalContent } from "@heroui/modal";
import React from "react";

interface MapModalProps {
  isOpen: boolean;
  onOpenChange: () => void;
}
const MapModal = ({ isOpen, onOpenChange }: MapModalProps) => {
  return (
    <Modal isOpen={isOpen} onOpenChange={onOpenChange} size="2xl">
      <ModalContent>
        {(onClose) => (
          <>
            <ModalBody className="p-0">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1615.9254597722654!2d-1.1339286902650432!3d52.63915745447631!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0xb7314784b68c14c0!2sUn.titled!5e0!3m2!1sen!2suk!4v1575994684235!5m2!1sen!2suk"
                width="600"
                height="450"
                frameBorder="0"
                className="border-none w-full"
                allowFullScreen={true}
              ></iframe>
            </ModalBody>
          </>
        )}
      </ModalContent>
    </Modal>
  );
};

export default MapModal;
