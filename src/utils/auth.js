// src/utils/auth.js

export const getUsers = () => {
  return JSON.parse(localStorage.getItem("users")) || [];
};

export const saveUser = (user) => {
  const users = getUsers();
  users.push(user);
  localStorage.setItem("users", JSON.stringify(users));
};

export const findUser = (email, password) => {
  const users = getUsers();
  return users.find(
    (user) => user.email === email && user.password === password
  );
};

export const resetPassword = (email, newPassword) => {
  const users = getUsers();
  const updatedUsers = users.map((user) =>
    user.email === email ? { ...user, password: newPassword } : user
  );
  localStorage.setItem("users", JSON.stringify(updatedUsers));
};
