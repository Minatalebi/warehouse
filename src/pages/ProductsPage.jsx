import { useState } from "react";
import { useGetProducts } from "../services/queries";
import EditModal from "../components/EditModal";
import ProductCard from "../components/ProductCard";
import { useDeleteSelectedItems } from "../services/mutations";
import AddProductModal from "../components/AddProductModal";
import DeleteAllProductsModal from "../components/DeleteAllProductsModal";
import toast from "react-hot-toast";
import styles from "./ProductsPage.module.css";
function ProductsPage() {
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isShowCheckedBox, setIsShowCheckedBox] = useState(false);
  const [isShowAddProductModal, setIsShowAddProductModal] = useState(false);
  const [isShowDeleteAllModal, setIsShowDeleteAllModal] = useState(false);
  const [isShowEditModal, setIsShowEditModal] = useState(false);
  const [ids, setids] = useState([]);
  const [searchValue, setSearchValue] = useState("");
  const [page, setPage] = useState(1);
  const pageNumbers = [];

  const { data, error, isPending } = useGetProducts(page, searchValue);

  for (let i = 1; i <= data?.data.totalPages; i++) {
    pageNumbers.push(i);
  }

  const { mutate } = useDeleteSelectedItems();
  const deleteSelectedItemsHandler = () => {
    const productsIds = {
      ids,
    };
    mutate(
      { data: productsIds },
      {
        onSuccess: () => {
          toast.success("کالاهای انتخاب شده با موفقیت حذف شدند");
          setIsShowDeleteAllModal(false);
        },
        onError: () => {
          toast.error("کالاهای انتخاب شده حذف نشدند");
          setIsShowDeleteAllModal(false);
        },
      }
    );
  };
  const editHandler = (id) => {
    setIsShowEditModal(true);
    const products = data.data.data;
    const selectedProduct = products.find((product) => product.id === id);
    setSelectedProduct(selectedProduct);
  };

  if (isPending) return <p>Loading...</p>;
  // if (error) return <p>Something went wrong!</p>;

  return (
    <>
      <div>
        <div>
          <div>
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M11.5 21C16.7467 21 21 16.7467 21 11.5C21 6.25329 16.7467 2 11.5 2C6.25329 2 2 6.25329 2 11.5C2 16.7467 6.25329 21 11.5 21Z"
                stroke="#282828"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M22 22L20 20"
                stroke="#282828"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <input
              type="text"
              name=""
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
              placeholder="جستجو کالا"
            />
          </div>
        </div>
        <div className={styles.navbar}>
          <div>
            <svg
              width="20"
              height="20"
              viewBox="0 0 30 30"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M11.25 27.5H18.75C25 27.5 27.5 25 27.5 18.75V11.25C27.5 5 25 2.5 18.75 2.5H11.25C5 2.5 2.5 5 2.5 11.25V18.75C2.5 25 5 27.5 11.25 27.5Z"
                stroke="#292D32"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M19.4624 23.125V18.25"
                stroke="#292D32"
                strokeWidth="1.5"
                strokeMiterlimit="10"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M19.4624 9.3125V6.875"
                stroke="#292D32"
                strokeWidth="1.5"
                strokeMiterlimit="10"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M19.4624 15.8125C21.2573 15.8125 22.7124 14.3574 22.7124 12.5625C22.7124 10.7676 21.2573 9.3125 19.4624 9.3125C17.6675 9.3125 16.2124 10.7676 16.2124 12.5625C16.2124 14.3574 17.6675 15.8125 19.4624 15.8125Z"
                stroke="#292D32"
                strokeWidth="1.5"
                strokeMiterlimit="10"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M10.5376 23.125V20.6875"
                stroke="#292D32"
                strokeWidth="1.5"
                strokeMiterlimit="10"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M10.5376 11.75V6.875"
                stroke="#292D32"
                strokeWidth="1.5"
                strokeMiterlimit="10"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M10.5376 20.6875C12.3325 20.6875 13.7876 19.2324 13.7876 17.4375C13.7876 15.6426 12.3325 14.1875 10.5376 14.1875C8.74267 14.1875 7.2876 15.6426 7.2876 17.4375C7.2876 19.2324 8.74267 20.6875 10.5376 20.6875Z"
                stroke="#292D32"
                strokeWidth="1.5"
                strokeMiterlimit="10"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span>مدیریت کالا</span>
          </div>
          <div className={styles.buttonNav}>
            <button
              onClick={() => {
                setIsShowCheckedBox((prev) => !prev);
                setids([]);
              }}
            >
              حذف گروهی محصولات
            </button>
            <button onClick={() => setIsShowAddProductModal(true)}>
              افزودن محصول
            </button>
          </div>
        </div>
        {isShowAddProductModal && (
          <AddProductModal
            setIsShowAddProductModal={setIsShowAddProductModal}
          />
        )}
        <div className={styles.tablediv}>
          <table>
            <thead>
              <tr>
                {isShowCheckedBox && (
                  <th>
                    {!!ids.length && isShowCheckedBox ? (
                      <button
                        title="حذف محصولات انتخاب شده"
                        onClick={() => setIsShowDeleteAllModal(true)}
                      >
                        <svg
                          width="20"
                          height="20"
                          viewBox="0 0 20 20"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            d="M17.5 4.98333C14.725 4.70833 11.9333 4.56666 9.15 4.56666C7.5 4.56666 5.85 4.65 4.2 4.81666L2.5 4.98333"
                            stroke="#F43F5E"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                          <path
                            d="M7.08325 4.14167L7.26659 3.05C7.39992 2.25833 7.49992 1.66667 8.90825 1.66667H11.0916C12.4999 1.66667 12.6083 2.29167 12.7333 3.05833L12.9166 4.14167"
                            stroke="#F43F5E"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                          <path
                            d="M15.7082 7.61667L15.1665 16.0083C15.0748 17.3167 14.9998 18.3333 12.6748 18.3333H7.32484C4.99984 18.3333 4.92484 17.3167 4.83317 16.0083L4.2915 7.61667"
                            stroke="#F43F5E"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                          <path
                            d="M8.6084 13.75H11.3834"
                            stroke="#F43F5E"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                          <path
                            d="M7.91675 10.4167H12.0834"
                            stroke="#F43F5E"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </button>
                    ) : null}
                  </th>
                )}
                <th>نام کالا</th>
                <th>موجودی</th>
                <th>قیمت</th>
                <th>شناسه‌ی کالا</th>
                <th></th>
              </tr>
            </thead>
            {error && <div>کالای مورد نظر یافت نشد!</div>}
            <tbody>
              {data?.data.data.map((product) => (
                <ProductCard
                  key={product.id}
                  data={data}
                  product={product}
                  isShowCheckedBox={isShowCheckedBox}
                  setIsShowEditModal={setIsShowEditModal}
                  onEdit={editHandler}
                  ids={ids}
                  setids={setids}
                />
              ))}
            </tbody>
          </table>
        </div>
        <div className={styles.pagei}>
          {pageNumbers.map((number) => (
            <button
              key={number}
              className={`page-btn ${
                page === number ? "tractive" : "trdeactive"
              }`}
              onClick={() => setPage(number)}
            >
              {number}
            </button>
          ))}
        </div>
        {isShowEditModal && (
          <EditModal
            selectedProduct={selectedProduct}
            setIsShowEditModal={setIsShowEditModal}
          />
        )}
        {isShowDeleteAllModal && (
          <DeleteAllProductsModal
            setIsShowDeleteAllModal={setIsShowDeleteAllModal}
            deleteSelectedItemsHandler={deleteSelectedItemsHandler}
          />
        )}
      </div>
    </>
  );
}

export default ProductsPage;
