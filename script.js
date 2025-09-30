const linkUrl = "https://jsonplaceholder.typicode.com/todos";

async function getTodos() {
  const response = await axios.get(linkUrl, {
    params: {
      _limit: 5
    }
  });
  response.data.map((todo) => console.log(todo.id, todo.title));
  console.log(response);
}

async function createTodo() {
  const newtodo = {
    userId: 1,
    title: "Learn Axios",
    completed: false
  };
  console.log(newtodo);
  const response = await axios.post(linkUrl, newtodo);
  console.log(response.data.id);
  return response.data.id;
}

async function updateTodo() {
  const response = await axios.put(linkUrl + "/1", {
    completed: true
  });
  console.log(response.data);
}

async function deleteTodo(id) {
  const response = await axios.delete(`${linkUrl}/${id}`);
  console.log("Status:", response.status);
}

async function run() {
  await getTodos();
  const createdId = await createTodo();
  await updateTodo();
  await deleteTodo(1);
}

run();
