import toast from "react-hot-toast";
import { useDeleteProduct } from "../services/mutations";
import Close from "./Close";

function DeleteModal({ id, setIsShowDeleteModal }) {
  const { mutate } = useDeleteProduct();

  const deleteHandler = (id) => {
    mutate(id, {
      onSuccess: () => {
        toast.success("محصول مورد نظر با موفقیت حذف شد.");
        setIsShowDeleteModal(false);
      },
      onError: () => {
        toast.error("محصول مورد نظر حذف نشد.");
        setIsShowDeleteModal(false);
      },
    });
  };
  return (
    <>
      <div></div>
      <div>
        <div>
          <Close />
          <div>آیا از حذف این محصول اطمینان دارید؟</div>
          <div>
            <button onClick={() => deleteHandler(id)}>حذف</button>
            <button onClick={() => setIsShowDeleteModal(false)}>لغو</button>
          </div>
        </div>
      </div>
    </>
  );
}

export default DeleteModal;
