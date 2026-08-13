import React, { useEffect, useState } from "react";
import API from "../services/api";

import TodoForm from "./TodoForm";
import TodoList from "./TodoList";
import SearchBar from "./SearchBar";
import Filter from "./Filter";

function Dashboard() {

    const [todos, setTodos] = useState([]);

    const [search, setSearch] = useState("");

    const [filter, setFilter] = useState("all");

    const loadTodos = async () => {

        const res = await API.get("/");

        setTodos(res.data);

    };

    useEffect(() => {

        loadTodos();

    }, []);

    const filteredTodos = todos.filter((todo) => {

        const matchSearch =
            todo.title.toLowerCase().includes(search.toLowerCase());

        const matchFilter =
            filter === "all"
                ? true
                : filter === "completed"
                ? todo.done
                : !todo.done;

        return matchSearch && matchFilter;

    });

    return (

        <div className="container mt-4">

            <div className="row mb-4">

                <div className="col-md-4">

                    <div className="card shadow">

                        <div className="card-body">

                            <h5>Total Todos</h5>

                            <h2>{todos.length}</h2>

                        </div>

                    </div>

                </div>

                <div className="col-md-4">

                    <div className="card shadow">

                        <div className="card-body">

                            <h5>Completed</h5>

                            <h2>

                                {todos.filter((t) => t.done).length}

                            </h2>

                        </div>

                    </div>

                </div>

                <div className="col-md-4">

                    <div className="card shadow">

                        <div className="card-body">

                            <h5>Pending</h5>

                            <h2>

                                {todos.filter((t) => !t.done).length}

                            </h2>

                        </div>

                    </div>

                </div>

            </div>

            <SearchBar
                search={search}
                setSearch={setSearch}
            />

            <Filter
                filter={filter}
                setFilter={setFilter}
            />

            <TodoForm refresh={loadTodos} />

            <TodoList
                todos={filteredTodos}
                refresh={loadTodos}
            />

        </div>

    );
}

export default Dashboard;