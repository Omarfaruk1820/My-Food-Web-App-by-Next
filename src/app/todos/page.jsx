const TodosPage = async () => {
  const res = await fetch("https://jsonplaceholder.typicode.com/todos", {
    cache: "force-cache",
  });
  if (!res.ok) {
    throw new error("faild to fetch todos");
  }
  const todosDatas = await res.json();
  console.log("here show the", todosDatas);

  return (
    <div>
      <h1 className="text-3xl">
        This is the Todos page show :{todosDatas.length}
      </h1>
      {todosDatas.map((item) => (
        <div key={item.id}>
         <div className="border border-green-400 ">
               <h3 className="text-3xl">{item.id}</h3>
          <h1 className="text-2xl">{item.title}</h1>
         </div>

        </div>
      ))}
    </div>
  );
};

export default TodosPage;
