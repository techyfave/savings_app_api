const SavingsPlan = require('../models/SavingsPlan');
const Wallet = require('../models/Wallet');

// Create savings plan
exports.createSavingsPlan = async (req, res, next) => {
    try {
        const {
            title,
            description,
            targetAmount,
            monthlyAmount,
            durationMonths,
            paymentType,
            recurrence,
            autoDebit
        } = req.body;

        // Validate minimum duration
        if (durationMonths < 3) {
            return res.status(400).json({
                success: false,
                message: 'Minimum savings duration is 3 months'
            });
        }

        // Validate monthly amount
        if (monthlyAmount * durationMonths < targetAmount) {
            return res.status(400).json({
                success: false,
                message: 'Monthly amount is insufficient to reach target amount'
            });
        }

        const savingsPlan = await SavingsPlan.create({
            user: req.userId,
            title,
            description,
            targetAmount,
            monthlyAmount,
            durationMonths,
            paymentType: paymentType || 'one-time',
            recurrence: recurrence || 'monthly',
            autoDebit: autoDebit || false
        });

        res.status(201).json({
            success: true,
            message: 'Savings plan created successfully',
            data: savingsPlan
        });
    } catch (error) {
        next(error);
    }
};

// Get all savings plans for user
exports.getUserSavingsPlans = async (req, res, next) => {
    try {
        const savingsPlans = await SavingsPlan.find({ user: req.userId })
            .sort({ createdAt: -1 });

        res.json({
            success: true,
            count: savingsPlans.length,
            data: savingsPlans
        });
    } catch (error) {
        next(error);
    }
};

// Get single savings plan
exports.getSavingsPlan = async (req, res, next) => {
    try {
        const savingsPlan = await SavingsPlan.findOne({
            _id: req.params.id,
            user: req.userId
        });

        if (!savingsPlan) {
            return res.status(404).json({
                success: false,
                message: 'Savings plan not found'
            });
        }

        res.json({
            success: true,
            data: savingsPlan
        });
    } catch (error) {
        next(error);
    }
};

// Update savings plan
exports.updateSavingsPlan = async (req, res, next) => {
    try {
        const savingsPlan = await SavingsPlan.findOneAndUpdate(
            { _id: req.params.id, user: req.userId, status: 'active' },
            req.body,
            { new: true, runValidators: true }
        );

        if (!savingsPlan) {
            return res.status(404).json({
                success: false,
                message: 'Savings plan not found or cannot be updated'
            });
        }

        res.json({
            success: true,
            message: 'Savings plan updated successfully',
            data: savingsPlan
        });
    } catch (error) {
        next(error);
    }
};

// Delete savings plan
exports.deleteSavingsPlan = async (req, res, next) => {
    try {
        const savingsPlan = await SavingsPlan.findOneAndUpdate(
            { _id: req.params.id, user: req.userId, status: 'active' },
            { status: 'cancelled' },
            { new: true }
        );

        if (!savingsPlan) {
            return res.status(404).json({
                success: false,
                message: 'Savings plan not found'
            });
        }

        res.json({
            success: true,
            message: 'Savings plan cancelled successfully'
        });
    } catch (error) {
        next(error);
    }
};

// Get savings progress
exports.getSavingsProgress = async (req, res, next) => {
    try {
        const savingsPlan = await SavingsPlan.findOne({
            _id: req.params.id,
            user: req.userId
        });

        if (!savingsPlan) {
            return res.status(404).json({
                success: false,
                message: 'Savings plan not found'
            });
        }

        const progress = {
            currentBalance: savingsPlan.currentBalance,
            targetAmount: savingsPlan.targetAmount,
            monthlyAmount: savingsPlan.monthlyAmount,
            progressPercentage: (savingsPlan.currentBalance / savingsPlan.targetAmount) * 100,
            monthsRemaining: savingsPlan.durationMonths,
            monthsCompleted: Math.floor(savingsPlan.currentBalance / savingsPlan.monthlyAmount),
            amountRemaining: savingsPlan.targetAmount - savingsPlan.currentBalance,
            startDate: savingsPlan.startDate,
            endDate: savingsPlan.endDate,
            nextPaymentDate: savingsPlan.nextPaymentDate
        };

        res.json({
            success: true,
            data: progress
        });
    } catch (error) {
        next(error);
    }
};