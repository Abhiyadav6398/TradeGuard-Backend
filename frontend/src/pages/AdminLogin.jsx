const login = async () => {
  console.log(form);

  try {
    const res = await api.post("/auth/admin-login", form);

    console.log(res.data);

    localStorage.setItem("adminToken", res.data.token);

    toast.success("Login Success");

    navigate("/admin-dashboard");
  } catch (err) {
    console.log(err);
    console.log(err.response);

    toast.error("Login Failed");
  }
};