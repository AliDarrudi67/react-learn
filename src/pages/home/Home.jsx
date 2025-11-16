export default function Home({course}) {
  return (
    <div>
      <h1>{course?.title}</h1>
      <p>
        {course?.desc}
      </p>
    </div>
  );
}
