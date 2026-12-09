import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  User,
  Mail,
  Phone,
  MapPin,
  Lock,
  LogOut,
  Edit3,
  Save,
  X,
  Camera,
  LoaderCircle,
  ShieldCheck,
  AlertCircle,
} from "lucide-react";
import { getme, logout } from "../api/auth.api";
import { updateUser } from "../api/users.api";
import { SetUser, SetLogout } from "../redux-toolkit/Reducers/AuthSlice";
import "./ProfileSettings.css";

export default function ProfileSettings() {
  const dispatch = useDispatch();
  const userData = useSelector((state) => state.auth.userData);

  const [user, setUser] = useState(userData);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [editing, setEditing] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [form, setForm] = useState({
    username: "",
    phone: "",
    avatar: "",
  });

  useEffect(() => {
    let active = true;

    const loadProfile = async () => {
      try {
        setLoading(true);
        const response = await getme();
        const currentUser = response.data.user;

        if (!currentUser) {
          throw new Error("User data was not returned by the server.");
        }

        if (active) {
          setUser(currentUser);
          dispatch(SetUser(currentUser));
          setForm({
            username: currentUser.username || "",
            phone: currentUser.phone || "",
            avatar: currentUser.avatar || "",
          });
        }
      } catch (err) {
        if (active) {
          setError(
            err.response?.data?.message ||
              err.message ||
              "Unable to load profile."
          );
        }
      } finally {
        if (active) setLoading(false);
      }
    };

    loadProfile();

    return () => {
      active = false;
    };
  }, [dispatch]);

  const handleEdit = () => {
    setForm({
      username: user?.username || "",
      phone: user?.phone || "",
      avatar: user?.avatar || "",
    });
    setEditing(true);
    setError("");
    setSuccess("");
  };

  const handleSave = async (event) => {
    event.preventDefault();
    setError("");
    setSuccess("");

    if (!user?._id) {
      setError("User ID is missing. Cannot update profile.");
      return;
    }

    try {
      setSaving(true);

      const payload = {
        username: form.username.trim(),
        phone: form.phone.trim(),
        avatar: form.avatar.trim(),
      };

      const response = await updateUser(user._id, payload);
      const updatedUser = response.data.user;

      if (!updatedUser) {
        throw new Error("The server did not return the updated user.");
      }

      setUser(updatedUser);
      dispatch(SetUser(updatedUser));
      setForm({
        username: updatedUser.username || "",
        phone: updatedUser.phone || "",
        avatar: updatedUser.avatar || "",
      });
      setEditing(false);
      setSuccess("Profile updated successfully.");
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Could not update profile. Please try again."
      );
    } finally {
      setSaving(false);
    }
  };

  const handleLogout = async () => {
    try {
      await logout();
    } catch (err) {
      console.error("Logout request failed:", err);
    } finally {
      localStorage.removeItem("token");
      dispatch(SetLogout());
      window.location.replace("/login");
    }
  };

  if (loading) {
    return (
      <div className="profile-state">
        <LoaderCircle className="profile-spinner" size={42} />
        <p>Loading your profile...</p>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="profile-state">
        <AlertCircle size={38} />
        <h2>Unable to load profile</h2>
        <p>{error || "Please log in again."}</p>
        <button onClick={() => window.location.replace("/login")}>
          Go to Login
        </button>
      </div>
    );
  }

  return (
    <main className="profile-page">
      <div className="profile-container">
        <header className="profile-heading">
          <div>
            <span className="profile-eyebrow">ACCOUNT SETTINGS</span>
            <h1>My Profile</h1>
            <p>Manage your personal information and account details.</p>
          </div>
        </header>

        {error && (
          <div className="profile-alert profile-alert-error">
            <AlertCircle size={18} />
            <span>{error}</span>
          </div>
        )}

        {success && (
          <div className="profile-alert profile-alert-success">
            <ShieldCheck size={18} />
            <span>{success}</span>
          </div>
        )}

        <section className="profile-card">
          <div className="profile-card-heading">
            <div className="profile-section-icon">
              <User size={21} />
            </div>
            <div>
              <h2>Personal Information</h2>
              <p>Your account details</p>
            </div>
            {!editing && (
              <button className="profile-outline-button profile-edit-button" onClick={handleEdit}>
                <Edit3 size={17} />
                Edit Profile
              </button>
            )}
          </div>

          <div className="profile-user-summary">
            <div className="profile-avatar">
              {user.avatar ? (
                <img
                  src={user.avatar}
                  alt="Profile"
                  onError={(event) => {
                    event.currentTarget.style.display = "none";
                  }}
                />
              ) : (
                <User size={42} />
              )}
            </div>
            <div className="profile-user-info">
              <h3>{user.username || "Admin"}</h3>
              <p>{user.email || "No email available"}</p>
              <span className="profile-role">{user.role || "Admin"}</span>
            </div>
          </div>

          {editing ? (
            <form className="profile-form" onSubmit={handleSave}>
              <label>
                Username
                <input
                  type="text"
                  value={form.username}
                  onChange={(event) =>
                    setForm({ ...form, username: event.target.value })
                  }
                  required
                />
              </label>

              <label>
                Phone Number
                <input
                  type="tel"
                  value={form.phone}
                  onChange={(event) =>
                    setForm({ ...form, phone: event.target.value })
                  }
                />
              </label>

              <label>
                Avatar URL
                <input
                  type="url"
                  value={form.avatar}
                  onChange={(event) =>
                    setForm({ ...form, avatar: event.target.value })
                  }
                  placeholder="https://example.com/avatar.png"
                />
              </label>

              <div className="profile-form-actions">
                <button
                  type="button"
                  className="profile-cancel-button"
                  onClick={() => setEditing(false)}
                  disabled={saving}
                >
                  <X size={17} />
                  Cancel
                </button>
                <button
                  type="submit"
                  className="profile-primary-button"
                  disabled={saving}
                >
                  {saving ? (
                    <LoaderCircle className="profile-button-spinner" size={17} />
                  ) : (
                    <Save size={17} />
                  )}
                  {saving ? "Saving..." : "Save Changes"}
                </button>
              </div>
            </form>
          ) : (
            <div className="profile-details">
              <div className="profile-detail">
                <Mail size={21} />
                <div>
                  <span>Email Address</span>
                  <strong>{user.email || "Not provided"}</strong>
                </div>
              </div>
              <div className="profile-detail">
                <Phone size={21} />
                <div>
                  <span>Phone Number</span>
                  <strong>{user.phone || "Not provided"}</strong>
                </div>
              </div>
              <div className="profile-detail">
                <ShieldCheck size={21} />
                <div>
                  <span>Account Role</span>
                  <strong>{user.role || "Admin"}</strong>
                </div>
              </div>
            </div>
          )}
        </section>

        <section className="profile-card">
          <div className="profile-card-heading">
            <div className="profile-section-icon">
              <MapPin size={21} />
            </div>
            <div>
              <h2>Addresses</h2>
              <p>Your saved delivery addresses</p>
            </div>
          </div>

          {user.addresses?.length ? (
            <div className="profile-address-list">
              {user.addresses.map((address, index) => (
                <article className="profile-address" key={index}>
                  <div className="profile-address-title">
                    <MapPin size={18} />
                    <strong>Address {index + 1}</strong>
                    {address.defaultAddress && (
                      <span className="profile-default-badge">Default</span>
                    )}
                  </div>
                  <p>
                    {[address.street, address.building, address.city, address.country]
                      .filter(Boolean)
                      .join(", ")}
                  </p>
                  {address.postalCode && (
                    <small>Postal Code: {address.postalCode}</small>
                  )}
                </article>
              ))}
            </div>
          ) : (
            <div className="profile-empty-address">
              <MapPin size={25} />
              <p>No addresses saved yet.</p>
            </div>
          )}
          <p className="profile-note">
            Address editing is not available through the currently documented API.
          </p>
        </section>

        <section className="profile-card">
          <div className="profile-card-heading">
            <div className="profile-section-icon">
              <Lock size={21} />
            </div>
            <div>
              <h2>Security</h2>
              <p>Keep your account secure</p>
            </div>
          </div>
          <div className="profile-security-info">
            <div>
              <strong>Password</strong>
              <p>Password reset is available through email verification.</p>
            </div>
            <a href="/forgot-password" className="profile-outline-button">
              Reset Password
            </a>
          </div>
          <p className="profile-note">
            Password reset requires an OTP sent to your registered email.
          </p>
        </section>

        <button className="profile-logout-button" onClick={handleLogout}>
          <LogOut size={19} />
          Logout
        </button>
      </div>
    </main>
  );
}
