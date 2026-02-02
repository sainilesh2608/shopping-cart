const ProfilePage = () => {
  const userId = localStorage.getItem("userId");

  return (
    <div style={{ padding: 20 }}>
      <h2>Profile</h2>

      <p><strong>User ID:</strong> {userId}</p>
      <p><strong>Email:</strong> (coming from API)</p>

      <p style={{ marginTop: 20 }}>
        This is your profile page. Later we’ll fetch user
        details from the server.
      </p>
    </div>
  );
};

export default ProfilePage;
