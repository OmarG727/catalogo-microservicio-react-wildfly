/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */
package ec.edu.instituto.catalogo.resource;

import ec.edu.instituto.catalogo.model.Producto;
import ec.edu.instituto.catalogo.repository.ProductoRepository;
import jakarta.inject.Inject;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import java.util.List;

@Path("/productos")
@Produces(MediaType.APPLICATION_JSON)
@Consumes(MediaType.APPLICATION_JSON)
public class ProductoResource {

    @Inject
    private ProductoRepository repository;

    @GET
    public List<Producto> obtenerProductos() {
        return repository.listarTodos();
    }

    @POST
    public Response crearProducto(Producto producto) {
        Producto nuevo = repository.guardar(producto);
        return Response.status(Response.Status.CREATED).entity(nuevo).build();
    }

    @DELETE
    @Path("/{id}")
    public Response eliminarProducto(@PathParam("id") Long id) {
        repository.eliminar(id);
        return Response.noContent().build();
    }
}