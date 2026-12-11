import Authorization from "@/src/components/auth/Authorization/Authorization"
import VerifyAccountForm from "@/src/features/auth/components/VerifyAccountForm/VerifyAccountForm"
import { Suspense } from "react"


const page = () => {
  return (
    <Authorization>
      <Suspense fallback={<div>Loading...</div>}>

        <VerifyAccountForm/>
      </Suspense>
    </Authorization>
  )
}

export default page