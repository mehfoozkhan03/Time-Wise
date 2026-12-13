import { ProfileBanner } from "./ProfileBanner/ProfileBanner"

import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { fetchAdminProfile } from "../../../store/adminAuthSlice";


export const AdminProfile = () => {

    const dispatch = useDispatch();

    useEffect(() => {
        dispatch(fetchAdminProfile());
    }, [dispatch]);

    return (
        <>
            <div className="adminProfile-container">
                <ProfileBanner />
            </div>
        </>
    )
}