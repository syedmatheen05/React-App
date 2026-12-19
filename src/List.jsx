import PropTypes  from "prop-types";
function List(props){
    const itemsList = props.items;
    const listItems = itemsList.map(item => 
    <li key={item.id}>{item.name}: 
    {item.calories}</li>
    )
    return(<>
    <h1>{props.category}</h1>
    <ul>{listItems}</ul>
    </>)
}
List.PropTypes = {
    category: PropTypes.string,
    items: PropTypes.arrayOf(PropTypes.shape({
        id: PropTypes.number,
        name: PropTypes.string,
        calories: PropTypes.number
    }))
}
List.defaultProps = {
    category: "Category",
    items: []
}
export default List