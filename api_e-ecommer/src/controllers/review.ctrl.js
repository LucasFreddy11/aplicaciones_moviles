import Review from "../models/review.model.js"
import Client from "../models/client.model.js"
import Product from "../models/product.model.js"

export class ReviewCtrl {


     // Nuevo método para obtener TODAS las reseñas (sin filtro por producto)
    static getAllReviews = async (req, res) => {
        try {
            const reviews = await Review.findAll({
                include: [
                    { model: Client, attributes: ['id', 'first_name', 'last_name', 'email'] },
                    { model: Product, attributes: ['id', 'name'] }
                ]
            });
            res.json(reviews);
        } catch (error) {
            console.error(error);
            res.status(500).json({ message: 'Error al obtener todas las reseñas', error: error.message });
        }
    };

    // Método actualizado para obtener reseñas por ID de producto
    static getReviewsByProductId = async (req, res) => {
        try {
            const { product_id } = req.params; // Ahora product_id se obtiene de la URL

            if (!product_id) { // Validación adicional
                return res.status(400).json({ message: 'Se requiere el ID del producto para esta búsqueda' });
            }

            const reviews = await Review.findAll({
                where: { product_id }, // Usamos la variable product_id correctamente
                include: [
                    { model: Client, attributes: ['id', 'first_name', 'last_name', 'email'] },
                    { model: Product, attributes: ['id', 'name'] }
                ]
            });

            if (reviews.length === 0) {
                return res.status(404).json({ message: 'No se encontraron reseñas para este producto' });
            }
            res.json(reviews);
        } catch (error) {
            console.error(error);
            res.status(500).json({ message: 'Error al obtener las reseñas por producto', error: error.message });
        }
    };

     //Get all reviews for a product
    static get = async (req, res) => {
        try {
            const { product_id } = req.params; 
            const reviews = await Review.findAll({
                where: { product_id }, 
                include: [
                    {
                        model: Client,
                        attributes: ['id', 'first_name', 'last_name', 'email'] 
                    },
                    {
                        model: Product,
                        attributes: ['id', 'name']
                    }
                ]
            });

            if (reviews.length === 0) {
                return res.status(404).json({ message: 'No encontraron reseñas en este producto' });
            }
            res.json(reviews)
        } catch (error) {
              console.error(error);
            res.status(500).json({ message: 'Error al obtener las reseñas', error });
        }
    };

    //Get review by id 
    static getById = async (req, res) => {
        try {
            const { id } = req.params;
            const review = await Review.findByPk(id, {
                include: [{
                    model: Client,
                    attributes: ['id', 'name', 'last_name', 'email']
                }, {
                    model: Product,
                    attributes: ['id', 'name']
                }
                ]
            });
            if (!review) {
                return res.status(404).json({ message: 'Reseña no encontrada' })
            }
            res.json(review);
        } catch (error) {
            console.error(error);
            res.status(500).json({ message: 'Error al obtener la reseña', error })
        }
    };

    //Create review
    static create = async (req, res) => {
        try {
            const { id_client, id_product, review_text } = req.body;
            const client = await Client.findByPk(id_client);
            const product = await Product.findByPk(id_product)

            if (!client || !product) {
                return res.status(404).json({ message: 'Cliente o producto no encontrado' });
            }

            const newReview = await Review.create({ id_client, id_product, review_text });

            res.status(201).json({ message: "Reseña creada correctamente", newReview });
        } catch (error) {
            res.status(500).json({ message: "Error al crear la reseña", error });
        }

    };

    //Update review
    static update = async (req, res) => {
        try {
            const { id } = req.params;
            const { review_text } = req.body;
            const review = await Review.findByPk(id);

            if (!review) {
                return res.status(404).json({ message: 'Reseña no encontrada' });
            }
            review.review_text = review_text;
            await review.save();
            res.json({message: 'Reseña actualizada correctamente', review})
        } catch (error) {
            return res.status(500).json({message:'Error al actualizar la reseña', error})
        }
    }
    
    //Delete review
    static delete = async (req, res) => {
        try {
            const {id} = req.params;
            const review  =   await Review.findByPk(id);
            if (!review) {
                return res.status(404).json({message:'Reseña no encontrada'});
            }
            await review.destroy( );
            res.json({message:'Reseña eliminada correctamente '})
        } catch (error) {
            res.status(505).json({message:'Error al el elimnar la reseña',error})
        }
        
    };
}
export default ReviewCtrl;