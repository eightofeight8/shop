import { useForm, type SubmitHandler } from "react-hook-form";
import { Paths } from "../../routes/paths"; 
import { Link, useNavigate } from "react-router";
import { errorMess } from "../../utils/errorMess"; 
import CustomInput from "../UI/CustomInput"; 
import CustomBtn from "../UI/CustomBtn"; 
import { useState, type ChangeEvent } from "react";
import type { IProfile } from "../../types";
import { userStore } from "../../store/userStore";
import { userPhoto } from "../../utils";

const ProfileBlock = () => {
  const {user} = userStore()
  const navigate = useNavigate();
  const [errorInfo, setErrorInfo] = useState("");
  const [image, setImage] = useState('')
  const addAvatar = (event: ChangeEvent<HTMLInputElement>)=>{
    if (event.target.files) {
      const render = new FileReader
      render.readAsDataURL(event.target.files[0])
      render.onload = ()=>{
        const str = typeof render.result == 'string' ? render.result : ''
        setImage(str);
      }
    }
  }
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isValid },
  } = useForm<IProfile>({ mode: "onChange" });

  const onSubmit: SubmitHandler<IProfile> = async (data) => {
    try {
      setErrorInfo("");
    //   await registerMutation.mutateAsync(data);
      console.log("Регистрация прошла успешно");
      navigate(Paths.login);
    } catch (error) {
      setErrorInfo(errorMess(error));
      console.dir(error);
    }
  };
  const pass = watch("password");
  return (
    <div className="enter">
      <h2 className="enter__title">Редактировать профиль</h2>
      {
        user && 
      <form onSubmit={handleSubmit(onSubmit)} className="enter__form">
        <CustomInput
          name="Ваше имя"
          type="text"
          placeholder="Имя"
          errors={errors.username}
          register={register("username", {
            required: "Это поле обязательно для заполнения",
            minLength: {
              value: 2,
              message: "Минимум 2 символа",
            },
            value: user.username
          })}
        />

        <CustomInput
          name="Ваша email"
          type="email"
          placeholder="Email"
          errors={errors.email}
          register={register("email", {
            required: "Это поле обязательно для заполнения",
            minLength: {
              value: 6,
              message: "Минимум 6 символов",
            },
            value: user.email
          })}
        />
        <CustomInput
          name="Ваш пароль"
          type="password"
          placeholder="Пароль"
          errors={errors.password}
          register={register("password", {
            required: "Это поле обязательно для заполнения",
            minLength: {
              value: 8,
              message: "Минимум 8 символов",
            },
          })}
        />
        <CustomInput
          name="Повторите пароль"
          type="password"
          placeholder="Повторите пароль"
          errors={errors.password2}
          register={register("password2", {
            required: "Это поле обязательно для заполнения",
            validate: (val) => val == pass || "Пароли не совпадают",
            minLength: {
              value: 8,
              message: "Минимум 8 символов",
            },
          })}
        />
        <CustomInput
          name="Изменить фото профиля"
          type="file"
          placeholder="photo"
          errors={errors.avatar}
          register={register("avatar", {
            onChange: addAvatar
          })}
        />
        {
          image
           ?
          <img src={image} alt="" className="enter__img" /> 
          :
          user.avatar 
          ? 
          <img src={import.meta.env.VITE_IMAGE_URL + user.avatar} alt="" className="enter__img" />
          :
          <img src={userPhoto} alt="" className="enter__img" />
        }

        <CustomBtn
          disabled={!isValid}
          text="Изменить"
          width={248}
          className="enter__btn"
        />
      </form>
      }
      <div className="enter__info">
        <p className="enter__error">{errorInfo}</p>
        <p className="enter__desc">
          Вернуться на страницу{" "}
          <Link className="enter__link" to={Paths.menu}>
            Меню
          </Link>
        </p>
      </div>
    </div>
  );
}

export default ProfileBlock