import Authorization from "@/src/components/auth/Authorization/Authorization"

import CreateAccountForm from "@/src/features/auth/components/CreateAccountForm/CreateAccountForm"


const page = () => {
  return (
    <Authorization>
      <CreateAccountForm/>
    </Authorization>
  )
}

export default page