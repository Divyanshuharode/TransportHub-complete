
import { useEffect } from "react";
import transporterStore from "../../store/transporter.store";

import ProfileSaveForm from "./ProfileSaveForm";
import ProfileDetails from "./ProfileDetails";
import PendingApproval from "./PendingApproval";
import { getProfileService } from "../../services/profile.service";

const Profile = () => {

    const { transporter, loginInfo } = transporterStore();

    const profileStatus = transporter?.[0]?.profile_status;

    useEffect(() => {
        getProfileService()
            .then((res) => {
                loginInfo([
                    {
                        ...transporter[0],
                        profile_status: res.data.data.profile_status
                    }
                ]);
            })
            .catch((error) => {
                if (error.response?.status === 404) {
                    loginInfo([
                        {
                            ...transporter[0],
                            profile_status: "INCOMPLETE"
                        }
                    ]);
                }
            });
    }, []);

    if (!profileStatus) {
        return <p className="text-white p-6">Loading profile...</p>;
    }

    return (
        <div className="min-h-full bg-[#070a13] p-4 sm:p-6 lg:p-8">

            {profileStatus === "INCOMPLETE" && <ProfileSaveForm />}

            {profileStatus === "PENDING" && <PendingApproval />}

            {profileStatus === "APPROVED" && <ProfileDetails />}

            {profileStatus === "REJECTED" && <ProfileSaveForm isRejected />}

        </div>
    );
};

export default Profile;