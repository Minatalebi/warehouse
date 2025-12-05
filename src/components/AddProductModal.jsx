import { useState } from "react";
import { useAddProduct } from "../services/mutations";
import toast from "react-hot-toast";

function AddProductModal({ setIsShowAddProductModal }) {
  const [product, setProduct] = useState({ name: "", price: "", quantity: "" });
  const [errors, setErrors] = useState({});
  const { mutate } = useAddProduct();
  const changeHandler = (e) => {
    setProduct((product) => ({ ...product, [e.target.name]: e.target.value }));
  };
  const submitHandler = (e) => {
    e.preventDefault();

    const validationErrors = {};
    if (product.name.trim() === "" || product.name == null) {
      validationErrors.name = "وارد کردن نام محصول الزامی است.";
    }
    if (product.price.trim() === "" || product.price == null) {
      validationErrors.price = "وارد کردن قیمت محصول الزامی است.";
    }
    if (product.quantity.trim() === "" || product.quantity == null) {
      validationErrors.quantity = "وارد کردن تعداد محصول الزامی است.";
    }
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length === 0) {
      mutate(product, {
        onSuccess: () => {
          toast.success("محصول با موفقیت ثبت شد.");
          setIsShowAddProductModal(false);
        },
        onError: () => {
          toast.error("محصول مدنظر ثبت نشد");
          setIsShowAddProductModal(false);
        },
      });
    }
  };
  return (
    <>
      <div></div>
      <div>
        <form onSubmit={submitHandler}>
          <h3>ایجاد محصول جدید</h3>
          <div>
            <label>نام کالا</label>
            <input
              type="text"
              name="name"
              value={product.name}
              onChange={changeHandler}
              placeholder="نام کالا"
            />
            <p>{errors.name}</p>
          </div>
          <div>
            <label>تعداد موجودی</label>
            <input
              type="number"
              name="quantity"
              value={product.quantity}
              onChange={changeHandler}
              placeholder="تعداد"
            />
            <p>{errors.quantity}</p>
          </div>
          <div>
            <label>قیمت</label>
            <input
              type="number"
              name="price"
              value={product.price}
              onChange={changeHandler}
              placeholder="قیمت"
            />
            <p>{errors.price}</p>
          </div>

          <div>
            <button>ایجاد</button>
            <button onClick={() => setIsShowAddProductModal(false)}>
              انصراف
            </button>
          </div>
        </form>
      </div>
    </>
  );
}

export default AddProductModal;
