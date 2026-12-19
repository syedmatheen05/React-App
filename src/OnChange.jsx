import React, {useState} from "react"
function OnChange(){
    const [name, setName] = useState();
    const [age, setAge] = useState();
    const [comments, setComments]= useState();
    const [gender, setGender] = useState();

    const changeName = (event) => setName(event.target.value);
    const changeAge = (event) => setAge(event.target.value);
    const changeComments = (event) => setComments(event.target.value);
    const changeGender = (event) => setGender(event.target.value);

    return(<div>
        <input type="text" onChange={changeName} />
        <p>{name}</p>
        <input type="number" onChange={changeAge} />
        <p>{age}</p>
        <textarea onChange={changeComments}/>
        <p>{comments}</p>
        <input type="radio" name="gender" value="male" 
        checked={gender === "male"}
        onChange={changeGender}/>male
        <input type="radio" name="gender" value="female"
        checked={gender === "female"}
        onChange={changeGender}/>female
        <p>{gender}</p>
    </div>);

}
export default OnChange