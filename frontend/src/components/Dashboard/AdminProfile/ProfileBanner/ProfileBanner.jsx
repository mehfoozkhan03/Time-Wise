import "./ProfileBanner.css";

import { CiMail } from "react-icons/ci";
import { FaRegCalendarAlt, FaRegClock } from "react-icons/fa";
import { GoShieldCheck } from "react-icons/go";
import { FaCrown } from "react-icons/fa6";

import { useSelector } from "react-redux";

export const ProfileBanner = () => {

    const { admin, isProfileLoading, profileError } = useSelector(
        (state) => state.adminAuth
    );

    const adminInfo = [
        {
            icon: <CiMail />,
            label: "Email",
            value: admin?.email || "Not available",
        },
        {
            icon: <FaRegCalendarAlt />,
            label: "Joined On",
            value: admin?.createdAt
                ? new Date(admin.createdAt).toLocaleDateString("en-IN")
                : "Not available",
        },
        {
            icon: <GoShieldCheck />,
            label: "Role",
            value: admin?.role || "Not available",
        },
        {
            icon: <FaRegClock />,
            label: "Last Login",
            value: admin?.lastLoginAt
                ? new Date(admin.lastLoginAt).toLocaleString("en-IN")
                : "Not available",
        },
    ];

    if (isProfileLoading) {
        return <p>Loading admin profile...</p>;
    }

    if (profileError) {
        return <p>Profile Error: {profileError}</p>;
    }

    return (
        <>
            <div className="adminProfile-container">
                {/* Profile Banner */}
                <div className="adminProfile-banner">
                    <FaCrown className="adminProfile-bannerCrown" />
                </div>

                {/* Profile Content */}
                <div className="adminProfile-content">

                    {/* Profile Details */}
                    <div className="adminProfile-main">

                        {/* Avatar */}
                        <div className="adminProfile-avatarWrapper">
                            <div className="adminProfile-avatar">
                                <FaCrown className="adminProfile-avatarCrown" />

                                <div className="adminProfile-person">
                                    <div className="adminProfile-hair"></div>
                                    <div className="adminProfile-face"></div>
                                    <div className="adminProfile-neck"></div>
                                    <div className="adminProfile-body">
                                        <div className="adminProfile-shirt"></div>
                                    </div>
                                </div>
                            </div>

                            <span className="adminProfile-avatarBadge">
                                Admin
                            </span>
                        </div>

                        {/* Admin Information */}
                        <div className="adminProfile-details">
                            <h1>{admin?.name || "Admin"}</h1>

                            <span className="adminProfile-adminBadge">
                                <FaCrown size={15} />
                                Administrator
                            </span>

                            <p className="adminProfile-designation">
                                {admin?.role === "admin" ? "Super Admin" : admin?.role}
                                <span>•</span> Time-Wise
                            </p>

                            <p className="adminProfile-description">
                                Manage the platform, control users and oversee all activities.
                            </p>
                        </div>

                        {/* Active Status */}
                        <div className="adminProfile-status">
                            <span></span>
                            Active
                        </div>
                    </div>

                    {/* Admin Information Cards */}
                    <div className="adminProfile-infoGrid">
                        {adminInfo.map((item, index) => (
                            <div className="adminProfile-infoCard" key={index}>
                                <div className="adminProfile-infoIcon">
                                    {item.icon}
                                </div>

                                <div className="adminProfile-infoText">
                                    <span>{item.label}</span>
                                    <h3>{item.value}</h3>
                                </div>
                            </div>
                        ))}
                    </div>

                </div>
            </div>
        </>
    )
}