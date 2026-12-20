
'use client'
import useSWR from 'swr'
import CategoryProductComponent, { CategoryInf } from './CategoryProductComponent'
const fetcher = (arg: string) =>fetch(arg)
.then((data) => data.json())
.then(data => data)
.catch(error => error)
export default function CategoryProductListComponent() {

    //use swr for fetching data from api
    const{data , error , isLoading} = useSWR(`/api/categories` , fetcher)
    if(error) return <div>faild to load data</div>
    if (isLoading) return <div>loading.......</div>
  return (
   <>
   {
    data.map((
        {slug , name,url}:CategoryInf)=> (
            <CategoryProductComponent key={slug} slug={slug} name = {name} url={url} />      
         ))
   }
   </>
  )
}
