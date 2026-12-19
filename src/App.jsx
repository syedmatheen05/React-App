import List from "./List.jsx";
function App(){
  const fruits = [
    {id: 1, name: "apple", calories: 47},
    {id: 2, name: "orange", calories: 72},
    {id: 3, name: "banana", calories: 65},
    {id: 4, name: "coconur", calories: 165},
  ];
  return(
    <>
    <List items={fruits} category="Fruits"/>
    </>
  );
}
export default App
