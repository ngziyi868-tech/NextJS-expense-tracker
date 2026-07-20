import Modal from "../Modal";

function AddExpensesModal({ show, onClose }) {
  return (
    <Modal show={show} onClose={onClose}>
      <h3>Hello, I am an expenses</h3>
    </Modal>
  );
}

export default AddExpensesModal;