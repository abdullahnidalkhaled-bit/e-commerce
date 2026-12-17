import userModel from "../models/userModel.js";

interface RegisterParams {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
}

export const register = async ({
  firstName,
  lastName,
  email,
  password,
}: RegisterParams) => {
  const findUser = await userModel.findOne({ email });
  if (findUser) {
    return { data: "User already exist!", statusCode: 400 };
  }

  const newUser = new userModel({ email, password, lastName, firstName });
  await newUser.save();

  return { data: newUser, statusCode: 200 };
};

interface LoginParams {
  email: string;
  password: string;
}

export const login = async ({ email, password }: LoginParams) => {
  const findUser = await userModel.findOne({ email });

  if (!findUser) {
    return { data: "Incorrect email or password!", statusCode: 400 };
  }

  const passwordMatch = password === findUser.password;
  if (passwordMatch) {
    return { data: findUser, statusCode: 200 };
  }
  return { data: "Incorrect email or password!", statusCode: 400 };
};
