export default function Home() {
  let teams = [
    {
      id: 1,
      title: "ali",
    },
    {
      id: 2,
      title: "reza",
    },
  ];
  let arrayMap = teams.map((item) => <h2>{item?.title}</h2>);
  return <div>{arrayMap}</div>;
}
