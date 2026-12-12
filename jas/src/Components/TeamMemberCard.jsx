import React from "react";
function MemberCard({id,name,role}){
    return(
        <>
        <h6>ID: {id}</h6>
        <h6>Name : {name}</h6>
        <h6>Role: {role}</h6>
        </>
    )
}
export default MemberCard