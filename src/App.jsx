import "./App.css";
import useProduct from "./hook/useProduct";
import { Table } from "antd";
import debounce from "./utils/debounce";

function App() {
  const {data, isLoading, page, limit, setPage, setLimit} = useProduct();
  const onSearchUser = (value) => {
    console.log(value, "value");
  }

  const handleBoundceUser = debounce(onSearchUser, 2000);
  const columns = [
    {
      title: "ID",
      dataIndex: "id",
    },
    {
      title: "Price",
      dataIndex: "price",
    },
    {
      title: "title",
      dataIndex: "title",
    },
  ];
  return (
    <div>
      <input placeholder="search" onChange={(e) => {handleBoundceUser(e.target.value)}} />
      <Table
        columns={columns}
        dataSource={data}
        rowKey="id"
        loading={isLoading}
        pagination = {
          {
            current: page,
            total: 20,
            pageSize: limit,
            onChange: (page, pageSize) => {
            setPage(page);
            setLimit(pageSize);
          },
        
          }
        }
      />
    </div>
  );
}

export default App;
