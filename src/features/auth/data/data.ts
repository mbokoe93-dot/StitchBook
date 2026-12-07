export interface SignUpFormData{
    fullName: string
    businessName: string
    email: string
    password: string
}

export const initialSignUpFormData: SignUpFormData ={
    fullName: "",
    businessName: "",
    email: "",
    password: "",
}