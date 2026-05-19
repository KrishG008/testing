"use client"
import { useParams, useRouter} from 'next/navigation'



const Exam = () => {

  const params = useParams();

  const count = Number(params.chapter)

  const router = useRouter();


  return (
    <div>
      <h1> exam:- JEE Mains chapter:- {params.chapter} </h1>
      <button onClick={()=>router.push(`/exam/${(count+1)}`)}>go to next page</button>
      <button onClick={()=>router.refresh()}>refresh</button>
    </div>
  )
}

export default Exam
