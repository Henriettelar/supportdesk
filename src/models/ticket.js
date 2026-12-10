import mongoose from 'mongoose';

const ticketSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        trim: true
    },
    priority: {
        type: String,
        required: true,
        enum: ['Høj', 'Middel', 'Lav']
    },
    status: {
        type: String,
        required: true,
        enum: ['Ledig', 'Overtaget', 'Afsluttet'],
        default: 'Ledig'
    },
    employee: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Employee',
        default: null
    },
    assignedAt: {
        type: Date,
        default: null
    },
    description: {
        type: String,
        required: true,
        trim: true
    }
}, { timestamps: true });

const Ticket = mongoose.models.Ticket || mongoose.model('Ticket', ticketSchema);

export default Ticket;
