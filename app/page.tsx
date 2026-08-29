"use client";
import dynamic from "next/dynamic";

const TodoApp = dynamic(() => import("./TodoApp"), {
  ssr: false, // ✅ component này KHÔNG được render ở server nữa
  loading: () => <p>Đang tải...</p>, // hiện tạm trong lúc chờ load ở client
});

export default function Page() {
  return <TodoApp />;
}
