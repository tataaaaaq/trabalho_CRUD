const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

module.exports = {
    async createGamer(req, res) {
        const { name, nickname } = req.body;

        try {
            const newGamer = await prisma.gamers.create({
                data: {
                    name,
                    nickname,
                },
            });
            res.status(201).json(newGamer);
        } catch (error) {
            res.status(500).json({ error: 'Failed to create gamer' });
        }
    },

    async getAllGamers(req, res) {
        try {
            const gamers = await prisma.gamers.findMany();
            res.status(200).json(gamers);
        } catch (error) {
            res.status(500).json({ error: 'Failed to retrieve gamers' });
        }
    },

    async getGamerById(req, res) {
        const { id } = req.params;

        try {
            const gamer = await prisma.gamers.findUnique({
                where: { id: parseInt(id) },
            });
            if (!gamer) {
                return res.status(404).json({ error: 'Gaemr not found' });
            }
            res.status(200).json(gamer);
        } catch (error) {
            res.status(500).json({ error: 'Failed to retrieve gamer' });
        }
    },

    async updateGamer(req, res) {
        const { id } = req.params;
        const { name, nickname } = req.body;

        try {
            const updateGamer = await prisma.gamers.update({
                where: { id: parseInt(id) },
                data: {
                    name,
                    nickname,
                },
            });
            res.status(200).json(updateGamer);
        } catch (error) {
            res.status(500).json({ error: 'Failed to update gamer' });
        }
    },


    async deleteGamer(req, res) {
        const { id } = req.params;

        try {
            await prisma.gamers.delete({
                where: { id: parseInt(id) },
            });
            res.status(204).send();
        } catch (error) {
            res.status(500).json({ error: 'Failed to delete gamer' });
        }
    }

}
