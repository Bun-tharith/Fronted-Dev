export default async function UserDetail(
    {
        params
    }:{
       params: Promise<{id:number}>
    }
){
    const {id} =await params;
    return(
        <h1>User List:{id}</h1>
    )
}