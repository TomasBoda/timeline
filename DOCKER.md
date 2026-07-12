# Docker

## Building the image

The multi-platform Docker image was built using the following commands:

```sh
# optionally remove the previously used container-builder
docker buildx rm container-builder
# build the image
docker buildx create --name container-builder --driver docker-container --bootstrap --use
docker buildx build --platform linux/amd64,linux/arm64 -t timeline:1.0 --output type=oci,dest=timeline.tar .
```

## Running the image

To run the Docker image, run the following command:

```sh
docker load -i timeline.tar
docker run -p 3000:3000 timeline:1.0
```