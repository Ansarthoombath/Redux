import React, { useState } from "react";
import {
  useGetPostsQuery,
  useCreatePostsMutation,
} from "./services/jsonPlaceholderApi";

const App = () => {

  const [newPost, setNewPost] = useState({ title:"", body: "", id:9999})
  const { data, error, isLoading } = useGetPostsQuery();
  const [createPost, { isLoading: isCreating, error: createError }] =
    useCreatePostsMutation();

  if (isLoading) return <p>Loading ...</p>;
  if (error) return <p>There was an error</p>;
  if (createError) return <p> There was an error while creating post</p>;
  console.log(data);

  const handelCreatePost = async () => {
    await createPost(newPost)
  }

  return (
    <>
    <div>
      <input type="text" placeholder="title" onChange={(e)=> setNewPost((prev) => ({...prev, title:e.target.value}))} />
      <input type="text" placeholder="body" onChange={(e)=> setNewPost((prev) => ({...prev, body:e.target.value}))} />

      <button onClick={handelCreatePost} disabled={isCreating}>create Post</button>
    </div>
      <div>
        {data?.map((post) => (
          <p>{post.title}</p>
        ))}
      </div>
    </>
  );
};

export default App;
