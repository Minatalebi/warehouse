import { useState } from "react";
import { useEditProduct } from "../services/mutations";
import toast from "react-hot-toast";

function EditModal({ selectedProduct, setIsShowEditModal }) {
  const { id, name, price, quantity } = selectedProduct;
  const [editedProduct, setEditedProduct] = useState({
    id,
    name,
    price,
    quantity,
  });
  const [errors, setErrors] = useState({});

  const { mutate } = useEditProduct();
  const changeHandler = (e) => {
    setEditedProduct((product) => ({
      ...product,
      [e.target.name]: e.target.value,
    }));
  };
  const submitHandler = (e) => {
    e.preventDefault();
    const validationErrors = {};
    if (editedProduct.name.trim() === "" || editedProduct.name == null) {
      validationErrors.name = "وارد کردن نام محصول الزامی است.";
    }
    if (editedProduct.price.trim() === "" || editedProduct.price == null) {
      validationErrors.price = "وارد کردن قیمت محصول الزامی است.";
    }
    if (
      editedProduct.quantity.trim() === "" ||
      editedProduct.quantity == null
    ) {
      validationErrors.quantity = "وارد کردن تعداد محصول الزامی است.";
    }
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length === 0) {
      mutate(editedProduct, {
        onSuccess: () => {
          toast.success("ویرایش با موفقیت انجام شد.");
          setIsShowEditModal(false);
        },
        onError: () => {
          toast.error("ویرایش انجام نشد.");
          setIsShowEditModal(false);
        },
      });
    }
  };

  return (
    <>
      <div></div>

      <div>
        <form onSubmit={submitHandler}>
          <h3 className="font-semibold">ویرایش اطلاعات</h3>

          <div className="w-full mt-7">
            <label className="inline-block mb-1">نام کالا</label>
            <input
              type="text"
              name="name"
              value={editedProduct.name}
              onChange={changeHandler}
              placeholder="نام کالا"
            />
            <p>{errors.name}</p>
          </div>

          <div className="w-full mt-5">
            <label className="inline-block mb-1">تعداد موجودی</label>
            <input
              type="number"
              name="quantity"
              value={editedProduct.quantity}
              onChange={changeHandler}
              placeholder="تعداد"
            />
            <p>{errors.quantity}</p>
          </div>

          <div className="w-full mt-5">
            <label className="inline-block mb-1">قیمت</label>
            <input
              type="number"
              name="price"
              value={editedProduct.price}
              onChange={changeHandler}
              placeholder="قیمت"
            />
            <p>{errors.price}</p>
          </div>

          <div>
            <button type="submit">ثبت اطلاعات جدید</button>
            <button onClick={() => setIsShowEditModal(false)}>انصراف</button>
          </div>
        </form>
      </div>
    </>
  );
}

export default EditModal;
