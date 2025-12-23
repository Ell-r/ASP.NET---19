using AutoMapper;
using Core.Models.Transportation;
using Domain.Entities.Transportation;

namespace Core.Mappers
{
    public class TransportationMapper : Profile
    {
        public TransportationMapper()
        {
            CreateMap<TransportationSeedModel, TransportationEntity>();
        }
    }
}
