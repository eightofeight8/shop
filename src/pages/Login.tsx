import { Link, useNavigate } from "react-router";
import AuthLayout from "../layouts/AuthLayout"
import { useState } from "react";
import { useForm, type SubmitHandler } from "react-hook-form";
import { Paths } from "../routes/paths";
import { errorMess } from "../utils/errorMess";
import CustomInput from "../components/UI/CustomInput";
import type { ILogin } from "../types";
import { useLoginMutation } from "../services/user";
import CustomBtn from "../components/UI/CustomBtn";

// adb-1700
// abd-1700@mail.ru
// Abdulla123

const Login = () => {
  const loginMutation = useLoginMutation();
  const navigate = useNavigate()
  const [errorInfo, setErrorInfo] = useState('');
  
  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm<ILogin>({mode: 'onChange'})
  
  const onSubmit: SubmitHandler<ILogin> = async (data) => {
    try {
      setErrorInfo('')
      await loginMutation.mutateAsync(data)
      console.log('Авторизация прошла успешно');
      navigate(Paths.menu)
    } catch (error) {
      setErrorInfo(errorMess(error))
      console.dir(error)
    }
  }
  
  return (
    <AuthLayout>
      <div className="enter">
        <h2 className="enter__title">Вход</h2>
        <form onSubmit={handleSubmit(onSubmit)} className="enter__form">
          <CustomInput 
            name="Ваш логин"
            type="text"
            placeholder="Логин"
            errors={errors.username}
            register={
              register('username', { 
                required: 'Это поле обязательно для заполнения',
                minLength: {
                  value: 2,
                  message: 'Минимум 2 символа'
                }
            })}
          />
          
         
          <CustomInput 
            name="Ваш пароль"
            type="password"
            placeholder="Пароль"
            errors={errors.password}
            register={
              register('password', { 
                required: 'Это поле обязательно для заполнения',
                minLength: {
                  value: 8,
                  message: 'Минимум 8 символов'
                }
            })}
          />
          
          <CustomBtn disabled={!isValid} text="Вход" width={248} className='enter__btn'/>
        </form>
        <div className="enter__info">
          <p className="enter__error">{errorInfo}</p>
          <p className="enter__desc">Нет акканута? </p>
          <Link className="enter__link" to={Paths.register}>Зарегистрироваться</Link>
        </div>
      </div>
    </AuthLayout>
  )
}

export default Login