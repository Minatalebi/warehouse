import Close from "./Close";

function DeleteAllProductsModal({
  setIsShowDeleteAllModal,
  deleteSelectedItemsHandler,
}) {
  return (
    <>
      <div></div>
      <div>
        <div>
          <Close />
          <div>آیا از حذف محصولات انتخاب شده اطمینان دارید؟</div>
          <div>
            <button onClick={deleteSelectedItemsHandler}>حذف</button>
            <button onClick={() => setIsShowDeleteAllModal(false)}>لغو</button>
          </div>
        </div>
      </div>
    </>
  );
}

export default DeleteAllProductsModal;
