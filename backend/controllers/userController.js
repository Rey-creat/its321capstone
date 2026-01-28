import User from '../models/User.js';

// Get Admin Profile
export const getUserProfile = async (req, res) => {
    try {
        const user = await User.findById(req.user.id).select('-password'); // Exclude password

        if (!user || user.role !== 'Admin') {
            return res.status(403).json({ error: 'Access denied. Admins only.' });
        }

        res.status(200).json(user);
    } catch (error) {
        res.status(500).json({ error: 'Could not fetch profile.' });
    }
};

// Update Admin Profile (only allows username update)
export const updateUserProfile = async (req, res) => {
    const { username } = req.body;

    try {
        const user = await User.findById(req.user.id);

        if (!user || user.role !== 'Admin') {
            return res.status(403).json({ error: 'Access denied. Admins only.' });
        }

        user.username = username || user.username;
        const updatedUser = await user.save();

        const sanitizedUser = updatedUser.toObject();
        delete sanitizedUser.password;

        res.status(200).json(sanitizedUser);
    } catch (error) {
        res.status(500).json({ error: 'Could not update profile.' });
    }
};