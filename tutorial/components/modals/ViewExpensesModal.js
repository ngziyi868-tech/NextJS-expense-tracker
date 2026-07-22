import { currencyFormatter } from "@/lib/utils";
import Modal from "../Modal";
import { FaRegTrashAlt } from "react-icons/fa";

function ViewExpenseModal({ show, onClose, expense }) {
  const deleteExpenseItemHandler = async (item) => {
    try {
        //Remove the item from the list
        const updatedItems=expense.items.filter((i)=>i.id!==item.id)
        //Update
    } catch (error) {
        
    }
  };

  return (
    <Modal show={show} onClose={onClose}>
      <div className="flex items-center justify-between">
        <h2 className="text-4xl">{expense.title}</h2>
        <button className="btn btn-danger">Delete</button>
      </div>

      <div>
        <h3 className="my-4 text-2xl">Expense History</h3>
        {expense.items.map((item) => {
          return (
            <div key={item.id} className="flex items-center justify-between">
              <small>
                {item.createdAt.toMillis
                  ? new Date(item.createdAt.toMillis()).toISOString()
                  : item.createdAt.toISOString()}
              </small>
              <p className="flex items-center gap-2">
                {currencyFormatter(item.amount)}
              </p>
              <button
                onClick={() => {
                  deleteExpenseItemHandler(item);
                }}
              >
                <FaRegTrashAlt />
              </button>
            </div>
          );
        })}
      </div>
    </Modal>
  );
}

export default ViewExpenseModal;
